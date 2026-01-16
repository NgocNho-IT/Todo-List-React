import './Hello.css'

const Hello = () => {
    const name = 'AnhNN'
    const student = {
        studenId: 'ST01',
        name: 'NhoPR'
    }
    return (
        <div>
            <h2 class='hello-header'>Hello {name}</h2>
            <button style= {{backgroundColor: 'red'}}>Say Hello</button>
            <hr />

            <h3>Name: {student.name}</h3>
            <h3>Studen ID: {student.studenId}</h3>
        </div>
    )
}

export default Hello;