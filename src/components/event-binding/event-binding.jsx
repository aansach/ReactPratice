

export function EventBinding() {
    function handleInsertClick(e) {
        console.log(`Button Value : ${ e.target.value }\nButton Class : ${ e.target.className }\nX Position :${ e.clientX }`);
    }
    return (
        <div className="p-4">
            <button value="Insert" className="btn btn-primary"
                onClick={handleInsertClick}>Insert</button>
        </div>
    )
}