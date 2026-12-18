
import { useState } from "react";
import type { FormEvent } from "react";

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  department: string;
}

const departments = [
  "Human Resources",
  "Finance",
  "Information Technology",
  "Marketing"
];

const initialEmployees: Employee[] = [
  {
    id: 1,
    firstName: "John",
    lastName: "Smith",
    department: "Finance"
  },
  {
    id: 2,
    firstName: "Sarah",
    lastName: "Brown",
    department: "Human Resources"
  }
];

interface FormProps {
  departments: string[];
  employees: Employee[];
  setEmployees: React.Dispatch<
    React.SetStateAction<Employee[]>
  >;
}

function EmployeeForm({
  departments,
  setEmployees
}: FormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [department, setDepartment] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrors([]);
    const newErrors: string[] = [];

    if (firstName.trim().length < 3) {
      newErrors.push(
        "First name must contain at least 3 characters."
      );
    }

    if (!departments.includes(department)) {
      newErrors.push("Please select an existing department.");
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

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
    <section>
      <h2>Add New Employee</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <label>First Name: </label>
          <input
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
          />
        </p>

        <p>
          <label>Last Name: </label>
          <input
            value={lastName}
            onChange={e => setLastName(e.target.value)}
          />
        </p>

        <p>
          <label>Department: </label>
          <select
            value={department}
            onChange={e => setDepartment(e.target.value)}
          >
            <option value="">Select Department</option>

            {departments.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </p>

        {errors.map(error => (
          <p key={error} style={{ color: "red" }}>
            {error}
          </p>
        ))}

        <button type="submit">Add Employee</button>
      </form>
    </section>
  );
}

export default function EmployeesLab() {
  const [employees, setEmployees] =
    useState<Employee[]>(initialEmployees);

  return (
    <main>
      <h1>Employees</h1>

      {departments.map(department => (
        <section key={department}>
          <h2>{department}</h2>

          {employees
            .filter(employee =>
              employee.department === department
            )
            .map(employee => (
              <p key={employee.id}>
                {employee.firstName} {employee.lastName}
              </p>
            ))}
        </section>
      ))}

      <EmployeeForm
        departments={departments}
        employees={employees}
        setEmployees={setEmployees}
      />
    </main>
  );
}
