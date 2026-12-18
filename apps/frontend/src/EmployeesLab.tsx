import { useState } from "react";
import type { FormEvent } from "react";

const departments = [
  "Finance",
  "Human Resources",
  "Information Technology",
  "Marketing"
];

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  department: string;
}

export default function EmployeesLab() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [department, setDepartment] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validation: string[] = [];

    if (firstName.trim().length < 3) {
      validation.push("First name must have at least 3 characters.");
    }

    if (!departments.includes(department)) {
      validation.push("Please select a department.");
    }

    setErrors(validation);

    if (validation.length > 0) return;

    setEmployees(previous => [
      ...previous,
      {
        id: Date.now(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        department
      }
    ]);

    setFirstName("");
    setLastName("");
    setDepartment("");
  }

  return (
    <main>
      <h1>Employees</h1>

      {departments.map(d => (
        <section key={d}>
          <h2>{d}</h2>

          {employees
            .filter(employee => employee.department === d)
            .map(employee => (
              <p key={employee.id}>
                {employee.firstName} {employee.lastName}
              </p>
            ))}
        </section>
      ))}

      <h2>Add Employee</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="First Name"
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
        />

        <input
          placeholder="Last Name"
          value={lastName}
          onChange={e => setLastName(e.target.value)}
        />

        <select
          value={department}
          onChange={e => setDepartment(e.target.value)}
        >
          <option value="">Select Department</option>

          {departments.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <button type="submit">Add Employee</button>

        {errors.map(error => (
          <p key={error} style={{ color: "red" }}>
            {error}
          </p>
        ))}
      </form>
    </main>
  );
}