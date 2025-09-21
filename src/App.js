import React, { Component } from 'react';
import './App.css';
import Header from './Comp/Header/Header';
import Categories from './Comp/Categories/Categories';

class App extends Component {
  state = {
    filterList: [],
  };

  componentDidMount() {
    const stored = JSON.parse(localStorage.getItem("filterList")) || [];
    this.setState({ filterList: stored });
  }

  handleAddTask = (newTask) => {
    const updatedList = [...this.state.filterList, newTask];
    this.setState({ filterList: updatedList });
    localStorage.setItem("filterList", JSON.stringify(updatedList));
  };

  categoryList = [
    { categoryId: "todo", categoryName: "To Do" },
    { categoryId: "inprogress", categoryName: "In Progress" },
    { categoryId: "done", categoryName: "Done" },
  ];

  render() {
    return (
      <div>
        <Header onAdd={this.handleAddTask} />
        <Categories categoryList={this.categoryList} filterList={this.state.filterList} />
      </div>
    );
  }
}

export default App;
