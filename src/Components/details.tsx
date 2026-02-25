

const Details = () => {
    const data = [
    { id: 1, name: 'ABC', age: 40},
    { id: 2, name: 'BCD', age: 30},
  ];
    return (
        <div>
 <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td>{row.id}</td>
            <td>{row.name}</td>
            <td>{row.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
     

        </div>
    )
}
export default Details;

