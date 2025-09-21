import React, { Component } from 'react';
import './Header.css';

class Header extends Component {
  state = {
    status: "High",
    category: "To Do",
    projectName: "",
    description: "",
    showForm: false,
  };

  toggleForm = () => {
    this.setState((prev) => ({ showForm: !prev.showForm }));
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  addSubmit = () => {
    const { status, category, projectName, description } = this.state;

    if (projectName.trim() === "" || description.trim() === "") return;

    const newTask = {
      id: Date.now(),
      status,
      category,
      projectName,
      description,
    };

    this.props.onAdd(newTask);

    this.setState({
      status: "High",
      category: "To Do",
      projectName: "",
      description: "",
      showForm: false,
    });
  };

  render() {
    return (
      <div className="header">
        <h1>Mobile App</h1>
        <div className="options">
          <select>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <select>
            <option>Upcoming</option>
            <option>Overdue</option>
          </select>
          <input type="search" placeholder="Search for anything here" />
        </div>

        <button className="add-task" onClick={this.toggleForm}>
          Add +
        </button>

        {this.state.showForm && (
          <div className="add-items">
            <select
              name="status"
              value={this.state.status}
              onChange={this.handleChange}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select
              name="category"
              value={this.state.category}
              onChange={this.handleChange}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>

            <input
              type="text"
              name="projectName"
              placeholder="Add your task name"
              value={this.state.projectName}
              onChange={this.handleChange}
            />
            <input
              type="text"
              name="description"
              placeholder="Add your description here"
              value={this.state.description}
              onChange={this.handleChange}
            />
            <button className="add-task" onClick={this.addSubmit}>
              Submit
            </button>
          </div>
        )}
      </div>
    );
  }
}

export default Header;
