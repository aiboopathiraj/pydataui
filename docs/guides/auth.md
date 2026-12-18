# Authentication, RBAC & API keys

Built-in auth for data portals and pipelines: JWT sessions, role-based access, and scoped
`pdu_live_...` API keys — using stdlib `hashlib.pbkdf2_hmac` for passwords and PyJWT for tokens.
No extra auth service to run.

## 1. Set up users and mount auth routes

```python
from pydataui import App
from pydataui.auth import AuthManager, Role

app = App(title="Corporate Analytics")
auth = AuthManager(
    secret_key="your-secure-random-secret-key-min-32-chars!",
    token_expire_hours=24,
)

auth.add_user(username="admin", password="SuperSecurePassword123!",
              email="admin@company.com", roles=[Role.ADMIN, Role.DATA_ENGINEER])
auth.add_user(username="jane", password="JanePassword456!",
              email="jane@company.com", roles=[Role.DATA_ANALYST])

app.setup_auth(auth)   # mounts POST /api/auth/login, GET /api/auth/me, API-key endpoints, …
```

`setup_auth` mounts the REST surface for you: `POST /api/auth/login` → `{ "token": "<jwt>" }`,
`GET /api/auth/me`, `POST /api/auth/register`, and API-key CRUD under `/api/auth/keys`.

## 2. Ready-made UI components

```python
from pydataui.auth import LoginPage, UserMenu, APIKeyManager, AuthGuard

@app.page("/login")
def login_view():
    return LoginPage(title="Enterprise Data Portal",
                     subtitle="Sign in with your team credentials",
                     redirect_to="/")

@app.page("/")
def dashboard():
    return Container(Heading("Dashboard"), UserMenu(current_user.get()))

@app.page("/settings/keys")
def keys_page():
    user = auth.require_auth_middleware(request)
    keys = auth.list_api_keys(user.id) if user else []
    return Container(APIKeyManager(keys=keys))

@app.page("/secret-reports")
def secret_view():
    return AuthGuard(Container(Heading("Confidential Sales Projections")),
                     redirect_to="/login")
```

## 3. Protect pages and endpoints by role

```python
from pydataui.auth import require_auth, require_role, require_api_key

@require_auth(redirect_to="/login")          # page: signed-in users only
def reports(): ...

@require_role("admin", "data_engineer")      # page: roles only
def pipeline_admin(): ...

@require_api_key(scopes=["read"])            # endpoint: pdu_live_... keys (ETL/cron callers)
def get_metrics(): ...
```

(The procedural DX exposes the same guards: `pdu.require_auth(roles=[...])`, `pdu.require_role(...)`.)

## 4. Call it with curl

```bash
# 1) login → JWT
curl -X POST localhost:8000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"jane","password":"JanePassword456!"}'

# 2) use the token, or an API key for pipelines
curl localhost:8000/api/auth/me -H "Authorization: Bearer <jwt>"
curl localhost:8000/api/v1/metrics -H "Authorization: Bearer pdu_live_..."
```

Generate/revoke keys in the UI (`APIKeyManager`) or via `/api/auth/keys` — scope them (`read`,
`write`) so a leaked key can't do everything. For production secret handling and session/CSRF
hardening, see [Production: security defaults](../production.md#security-defaults-check-these-first).
