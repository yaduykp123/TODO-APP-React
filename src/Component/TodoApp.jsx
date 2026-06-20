import React, { useState } from 'react'
import { Container, Form, Button, ListGroup } from 'react-bootstrap'

export const TodoApp = () => {

  const [data, setData] = useState("")
  const [store, setStore] = useState([])
  const [editId, setEditId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    addTodo()
  }

  const addTodo = () => {
    if (!data.trim()) return

    if (editId === null) {
      setStore([...store, { TodoData: data, id: Date.now() }])
    } else {
      setStore(
        store.map((val) =>
          val.id === editId ? { ...val, TodoData: data } : val
        )
      )
      setEditId(null)
    }

    setData("")
  }

  const EditUpdate = (id) => {
    const selectedTodo = store.find((val) => val.id === id)
    setData(selectedTodo.TodoData)
    setEditId(id)
  }

  const DeleteFn = (id) => {
    setStore(store.filter((val) => val.id !== id))
  }

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">📝 Todo App</h2>

      <Form onSubmit={handleSubmit} className="d-flex gap-2 mb-3">
        <Form.Control
          type="text"
          placeholder="Enter todo..."
          value={data}
          onChange={(e) => setData(e.target.value)}
        />

        <Button
          variant={editId === null ? "primary" : "warning"}
          type="submit"
        >
          {editId === null ? "Add" : "Update"}
        </Button>
      </Form>

      <ListGroup>
        {store.map((val) => (
          <ListGroup.Item
            key={val.id}
            className="d-flex justify-content-between align-items-center"
          >
            {val.TodoData}

            <div>
              <Button
                variant="outline-success"
                size="sm"
                className="me-2"
                onClick={() => EditUpdate(val.id)}
              >
                Edit
              </Button>

              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => DeleteFn(val.id)}
              >
                Delete
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  )
}
