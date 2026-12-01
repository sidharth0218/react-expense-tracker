export default function({label,handle}){
    return (
        <button className="button" onClick={handle}>
            {label}
        </button>
    )
}