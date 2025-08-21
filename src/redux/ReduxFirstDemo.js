
import { createStore } from 'redux';
const initState = {
  todos: []
};

function myReducer(state = initState, action) {
console.log(action,state);
}

const store = createStore(myReducer);

store.dispatch({ type: 'ADD_TODO', todo: 'Information' });
console.log('Updated state:', store.getState());


