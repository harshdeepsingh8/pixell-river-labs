
interface Role {
  firstName: string;
  lastName: string;
  role: string;
}

const leadership: Role[] = [
  {
    firstName: "John",
    lastName: "Smith",
    role: "Chief Executive Officer"
  },
  {
    firstName: "Sarah",
    lastName: "Brown",
    role: "Chief Financial Officer"
  },
  {
    firstName: "Michael",
    lastName: "Wilson",
    role: "Chief Technology Officer"
  }
];

export default function Organization() {
  return (
    <main>
      <h1>Organization</h1>
      <h2>Leadership and Management</h2>

      <table style={{ width: "100%" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left" }}>Name</th>
            <th style={{ textAlign: "right" }}>Role</th>
          </tr>
        </thead>

        <tbody>
          {leadership.map(person => (
            <tr key={person.firstName + person.lastName}>
              <td>
                {person.firstName} {person.lastName}
              </td>

              <td style={{ textAlign: "right" }}>
                {person.role}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
