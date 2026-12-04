import { Show, SignInButton, useAuth } from "@clerk/react";
import { useEffect, useState } from "react";
import { useForm } from "../../../hooks/useForm";
import { getDepartments } from "../../../repositories/employeeRepo";
import { createEmployee } from "../../../services/employeeService";
import type { Department } from "../../../types/department";
import styles from "../Features.module.css";

export function Employees() {
  const { getToken } = useAuth();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    getDepartments()
      .then(setDepartments)
      .catch(() => setLoadError("Could not load departments."));
  }, []);

  const { values, errors, message, update, handleSubmit, isSubmitting } = useForm(
    {
      firstName: "",
      lastName: "",
      departmentId: "",
    },
    async (values) => {
      const token = await getToken();

      if (!token) {
        return {
          success: false as const,
          errors: { form: "Log in again before adding an employee." },
        };
      }

      return createEmployee(values, token);
    },
    async () => {
      setDepartments(await getDepartments());
      setLoadError("");
    },
  );

  return (
    <>
      <section>
        <h1>Employees by Department</h1>
        {loadError && <p role="alert">{loadError}</p>}

        {departments.map((department) => (
          <section key={department.id}>
            <h2>{department.name}</h2>
            <ul className={styles.employees}>
              {department.employees.map((employee) => (
                <li key={employee.id}>
                  {employee.firstName} {employee.lastName}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <Show when="signed-in">
        <section className={styles.input}>
          <h2>Add New Employee</h2>

          <form onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="employee-first-name">First Name: </label>
              <input
                id="employee-first-name"
                name="firstName"
                type="text"
                value={values.firstName}
                onChange={(event) => update("firstName", event.target.value)}
              />
              {errors.firstName && (
                <p className={styles.error} role="alert">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label htmlFor="employee-last-name">Last Name: </label>
              <input
                id="employee-last-name"
                name="lastName"
                type="text"
                value={values.lastName}
                onChange={(event) => update("lastName", event.target.value)}
              />
              {errors.lastName && (
                <p className={styles.error} role="alert">{errors.lastName}</p>
              )}
            </div>

            <div>
              <label htmlFor="employee-department">Department: </label>
              <select
                id="employee-department"
                name="departmentId"
                value={values.departmentId}
                onChange={(event) => update("departmentId", event.target.value)}
              >
                <option value="">-- Select Department --</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
              {errors.departmentId && (
                <p className={styles.error} role="alert">{errors.departmentId}</p>
              )}
            </div>

            <button type="submit" disabled={isSubmitting}>Add Employee</button>
            {message && <p role="status">{message}</p>}
          </form>
        </section>
      </Show>

      <Show when="signed-out">
        <section className={styles.input} aria-label="Sign in to add an employee">
          <p>Log in to add an employee.</p>
          <SignInButton mode="modal">
            <button type="button">Log in</button>
          </SignInButton>
        </section>
      </Show>
    </>
  );
}