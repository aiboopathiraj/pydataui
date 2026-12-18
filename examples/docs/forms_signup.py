"""Batched forms with inline Pydantic validation.

Run: python forms_signup.py
"""
from pydantic import BaseModel, Field

import pydataui as pdu

pdu.set_page_config(title="Team Signup", theme="zinc")


class SignupSchema(BaseModel):
    username: str = Field(min_length=4, max_length=16, pattern=r"^[a-z0-9_]+$")
    email: str = Field(min_length=5, description="Work email")
    team_size: int = Field(ge=1, le=500)


def handle_signup(username: str = "", email: str = "", team_size: int = 1):
    pdu.session_state["signed_up"] = f"{username} <{email}> — team of {team_size}"


@pdu.page("/")
def signup_page():
    pdu.title("Create your workspace")
    pdu.write("Form fields only sync on submit — one request, then one re-render.")

    # schema=SignupSchema turns Pydantic rules into inline field errors + HTML attributes.
    with pdu.form("signup", schema=SignupSchema, clear_on_submit=False):
        pdu.text_input("Username", key="username", placeholder="ada_lovelace")
        pdu.text_input("Work email", key="email", placeholder="ada@example.com")
        pdu.number_input("Team size", min_value=1, max_value=500, value=5, key="team_size")
        pdu.form_submit_button("Create workspace", on_click=handle_signup)

    saved = pdu.session_state.get("signed_up")
    if saved:
        pdu.success(f"Workspace created for {saved}")


if __name__ == "__main__":
    pdu.run(port=8000)
