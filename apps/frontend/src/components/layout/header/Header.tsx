import { Show, SignInButton, SignOutButton, SignUpButton } from '@clerk/react'
import { NavLink } from 'react-router-dom'
import pixellRiverLogo from './pixell-river-logo.svg'
import styles from './Header.module.css'

export function Header() {
  return (
    <header className={styles.header}>
      <section className={styles.banner}>
        <a href="#">Pixell River Employee Directory</a>
        <img
          className={styles.logo}
          src={pixellRiverLogo}
          alt="Pixell River Financial Logo"
        />
      </section>

      <nav className={styles.nav}>
        <NavLink
          to="employees"
          className={({ isActive }) => (isActive ? styles.active : '')}
        >
          Employees
        </NavLink>

        <NavLink
          to="organization"
          className={({ isActive }) => (isActive ? styles.active : '')}
        >
          Organization
        </NavLink>

        <Show when="signed-out">
          <SignInButton mode="modal">
            <button type="button">Log in</button>
          </SignInButton>

          <SignUpButton mode="modal">
            <button type="button">Create account</button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <SignOutButton>
            <button type="button">Log out</button>
          </SignOutButton>
        </Show>
      </nav>
    </header>
  )
}