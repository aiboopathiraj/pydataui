"""JWT auth, RBAC and API keys in one file.

Run: python auth_quickstart.py
"""
import pydataui as pdu
from pydataui import App
from pydataui.auth import AuthManager, LoginPage, Role, UserMenu, current_user, require_role

app = App(title="Corporate Analytics", theme="linear")

# In production use a random 32+ character secret, e.g. secrets.token_urlsafe(48).
auth = AuthManager(
    secret_key="change-me-to-a-long-random-secret-key-32-chars!",
    token_expire_hours=24,
)
auth.get_or_create_user("admin", "SuperSecurePassword123!", email="admin@company.com", roles=[Role.ADMIN])
auth.get_or_create_user("jane", "JanePassword456!", email="jane@company.com", roles=[Role.DATA_ANALYST])
app.setup_auth(auth)  # mounts /api/auth/login, /api/auth/me and the API-key endpoints


@app.page("/login")
def login_view():
    return LoginPage(
        title="Corporate Analytics",
        subtitle="Sign in with your team credentials",
        redirect_to="/",
    )


@app.page("/")
def dashboard():
    # Once auth is configured, pages are protected by default: anonymous browsers are
    # redirected to /login before this function even runs.
    return pdu.Container(
        pdu.Heading("Confidential revenue dashboard", level=1),
        pdu.Text("Signed-in users only. Role-gated pages use @require_role."),
        UserMenu(current_user.get()),
    )


@app.page("/admin/keys")
@require_role("admin")
def key_admin():
    return pdu.Container(
        pdu.Heading("Admin · API keys", level=1),
        pdu.Text("Only users with the admin role can open this page."),
    )


if __name__ == "__main__":
    app.run(port=8000)
