
const TableItems = ({ items }) => {

    return(
        <>
        {items.map((item) => (
        <tr key={item.id} className="bg-neutral-primary border-b border-gray-200 justify-center">
            <th scope="row" className="flex text-heading px-2 py-1 font-medium whitespace-nowrap">{item.Hora}</th>
            <td className="px-2 py-2 text-center">{item.total}</td>
            <td className="px-2 py-2">Produccion</td>
        </tr>
      ))}
      </>
    )
}

export default TableItems