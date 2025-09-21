import './Categories.css';
import FilterHead from '../FilterHead/FilterHead';

const Categories = ({ categoryList, filterList }) => {
  return (
    <div className="categories">
      {categoryList.map((category) => {
        const tasks = filterList.filter(
          (task) => task.category === category.categoryName
        );

        return (
          <div className="category" id={category.categoryId} key={category.categoryId}>
            <h2>{category.categoryName}</h2>
            {tasks.length === 0 ? (
              <p>No tasks</p>
            ) : (
              tasks.map((task) => <FilterHead key={task.id} task={task} />)
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Categories;
