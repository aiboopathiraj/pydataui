import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { H2, H3, IC, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Forms & validation',
  description:
    'Batched PyDataUI forms with pdu.form(), submit handlers and Pydantic schema validation with inline errors.',
};

const toc = [
  { id: 'complete-example', title: 'Complete example' },
  { id: 'form-basics', title: 'How forms work' },
  { id: 'schema-validation', title: 'Pydantic schema validation' },
  { id: 'handlers', title: 'Submit handlers' },
  { id: 'after-submit', title: 'After submit' },
  { id: 'drafts', title: 'Drafts & progressive POST' },
  { id: 'api', title: 'Form API at a glance' },
];

export default function FormsPage() {
  return (
    <DocsShell href="/docs/core/forms" toc={toc}>
      <P>
        A <IC>pdu.form()</IC> batches its widgets so their values only sync on submit — one request, one re-render,
        instead of a round-trip per keystroke. Pass a Pydantic model as <IC>schema=</IC> and its rules become inline
        field errors plus HTML validation attributes on the inputs.
      </P>

      <H2 id="complete-example">Complete example</H2>
      <P>
        The file below is a full signup form: three inputs inside a form block, a Pydantic schema, a submit handler and
        a success banner driven by session state.
      </P>
      <CodeFile path="examples/docs/forms_signup.py" />
      <P>
        Run it with <IC>python examples/docs/forms_signup.py</IC>. Submitting an invalid username (uppercase or too
        short), an invalid email or a team size outside 1–500 is rejected server-side with inline field errors; a valid
        submit calls <IC>handle_signup</IC> and renders <IC>Workspace created for …</IC>.
      </P>

      <H2 id="form-basics">How forms work</H2>
      <ul>
        <li>
          <IC>with pdu.form(&quot;signup&quot;):</IC> opens a batched form keyed by name. The key identifies the form
          for validation errors and drafts.
        </li>
        <li>
          Inside the block, widgets still take <IC>key=</IC> — the <IC>key</IC> is the field name your submit handler
          receives and the name Pydantic validates against.
        </li>
        <li>
          <IC>pdu.form_submit_button(&quot;Create workspace&quot;, on_click=handle_signup)</IC> submits the form. The
          handler receives the collected field values as keyword arguments.
        </li>
        <li>
          Values only sync to session state on submit; the rest of the script runs after the form block as usual.
        </li>
      </ul>
      <CodeBlock
        filename="form_minimal.py"
        code={`def apply_filters(dataset: str = "", region: str = "US-East"):
    pdu.session_state["applied"] = f"{dataset} · {region}"

with pdu.form("filters", clear_on_submit=False, border=True):
    pdu.text_input("Dataset", key="dataset", placeholder="orders")
    pdu.selectbox("Region", ["US-East", "EU-Central", "APAC"], key="region")
    pdu.form_submit_button("Apply", on_click=apply_filters)

applied = pdu.session_state.get("applied")
if applied:
    pdu.info(f"Applied: {applied}")`}
      />

      <H2 id="schema-validation">Pydantic schema validation</H2>
      <P>
        Define a <IC>pydantic.BaseModel</IC> with the field constraints you want and pass{' '}
        <IC>schema=SignupSchema</IC> to <IC>pdu.form()</IC>. PyDataUI maps the schema onto the form fields, renders
        inline errors when validation fails, and re-renders the form with the user&apos;s input preserved:
      </P>
      <CodeBlock
        filename="schema.py"
        code={`from pydantic import BaseModel, Field

class SignupSchema(BaseModel):
    username: str = Field(min_length=4, max_length=16, pattern=r"^[a-z0-9_]+$")
    email: str = Field(min_length=5, description="Work email")
    team_size: int = Field(ge=1, le=500)

with pdu.form("signup", schema=SignupSchema):
    pdu.text_input("Username", key="username", placeholder="ada_lovelace")
    pdu.text_input("Work email", key="email", placeholder="ada@example.com")
    pdu.number_input("Team size", min_value=1, max_value=500, value=5, key="team_size")
    pdu.form_submit_button("Create workspace", on_click=handle_signup)`}
      />
      <Table
        head={['Field rule', 'What the user sees']}
        rows={[
          [<IC key="a">min_length / max_length / pattern</IC>, 'Inline error on the username field; submitted input is kept'],
          [<IC key="b">ge / le on ints</IC>, 'Range error on the numeric field plus input min/max attributes'],
          [<IC key="c">Email format / custom validators</IC>, 'Field-level message rendered from Pydantic validation'],
          ['Valid submission', 'Handler is called once with the validated values'],
        ]}
      />
      <Callout kind="tip" title="Read errors programmatically">
        <p>
          Within a render pass, <IC>pdu.get_form_errors(&quot;signup&quot;)</IC> returns the current{' '}
          <IC>&#123;field: message&#125;</IC> map if you want to render a custom error summary alongside the inline
          errors.
        </p>
      </Callout>

      <H2 id="handlers">Submit handlers</H2>
      <P>
        A submit handler is an ordinary Python function. Declare defaults for every field you want so missing optional
        fields never raise, and do the work inside the handler — query, validate, call an API, write to the database.
      </P>
      <CodeBlock
        filename="handlers.py"
        code={`def handle_signup(username: str = "", email: str = "", team_size: int = 1):
    save_workspace(username=username, email=email, seats=team_size)
    pdu.session_state["signed_up"] = f"{username} <{email}> — team of {team_size}"

# The form_submit_button wires the handler:
# pdu.form_submit_button("Create workspace", on_click=handle_signup)`}
      />
      <P>
        Handlers can be sync or async. Mutating <IC>pdu.session_state</IC> inside the handler is what drives any
        result banners rendered below the form.
      </P>

      <H2 id="after-submit">After submit</H2>
      <ul>
        <li>
          <IC>clear_on_submit=False</IC> keeps the values in the inputs after submit — useful for repeated edits; set{' '}
          <IC>True</IC> to reset the form once the handler succeeds.
        </li>
        <li>
          <IC>redirect_to=&quot;/welcome&quot;</IC> sends the browser to another page after a successful submit (for
          example to a confirmation route registered with <IC>@pdu.page</IC>).
        </li>
        <li>
          Render feedback conditionally from session state as shown in the complete example — no extra plumbing.
        </li>
      </ul>
      <CodeBlock
        filename="redirect_after_submit.py"
        code={`with pdu.form("signup", schema=SignupSchema, clear_on_submit=True, redirect_to="/welcome"):
    pdu.text_input("Username", key="username")
    pdu.text_input("Work email", key="email")
    pdu.number_input("Team size", min_value=1, max_value=500, value=5, key="team_size")
    pdu.form_submit_button("Create workspace", on_click=handle_signup)

@pdu.page("/welcome", public=True)
def welcome():
    pdu.title("Welcome aboard")
    pdu.success(pdu.session_state.get("signed_up", "Workspace ready."))`}
      />

      <H2 id="drafts">Drafts &amp; progressive POST</H2>
      <P>
        Forms also support draft persistence and work without JavaScript. Set <IC>persist_draft=True</IC> on a form to
        keep unsaved input in the browser, and use the draft-mode helpers when the app should save partial state:
      </P>
      <CodeBlock
        filename="drafts.py"
        code={`with pdu.form("profile", persist_draft=True):
    pdu.text_input("Display name", key="display_name")
    pdu.text_input("Team", key="team")
    pdu.form_submit_button("Save profile", on_click=save_profile)

# Server-side draft mode helpers:
pdu.enable_draft_mode(redirect_to="/")     # enter draft mode
pdu.is_draft_mode()                        # -> bool
pdu.disable_draft_mode(redirect_to="/")    # leave draft mode`}
      />
      <P>
        Forms submit as standard HTML POST and follow Post/Redirect/Get when <IC>redirect_to</IC> is set, so they
        still work with JavaScript disabled or during a brief network hiccup.
      </P>

      <H2 id="api">Form API at a glance</H2>
      <Table
        head={['API', 'Purpose']}
        rows={[
          [<IC key="a">pdu.form(key, *, clear_on_submit, border, persist_draft, schema, redirect_to)</IC>, 'Context manager that batches widgets until submit'],
          [<IC key="b">pdu.form_submit_button(label, on_click=...)</IC>, 'Submit control wired to your Python handler'],
          [<IC key="c">pdu.get_form_errors(form_key)</IC>, 'Current validation errors for a form, as a field → message dict'],
          [<IC key="d">pdu.enable_draft_mode / disable_draft_mode / is_draft_mode</IC>, 'Toggle and inspect draft mode'],
        ]}
      />
      <Callout kind="info" title="Next">
        <p>
          Need to submit to an API route directly, or show the values in a table? See{' '}
          <Link href="/docs/core/data">Data &amp; charts</Link> and{' '}
          <Link href="/docs/integrations/fastapi">FastAPI embedding</Link>. Prefer JSON APIs over HTML form posts?{' '}
          <IC>@router.post</IC> on <IC>pdu.get_fastapi()</IC> shares the same process and Pydantic models.
        </p>
      </Callout>
    </DocsShell>
  );
}
