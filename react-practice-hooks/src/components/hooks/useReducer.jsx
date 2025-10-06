import React, { useReducer } from 'react';

function CounterReduce() {

    const counterReducer = (state, actionFn) => {
        return actionFn(state);
    };

    const [state, dispatch] = useReducer(counterReducer, { count: 0 });

    const increment = (state) => ({ count: state.count + 1 });
    const decrement = (state) =>
        state.count > 0 ? { count: state.count - 1 } : state;

    return (
        <div>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch(increment)}>Increment</button>
            <button onClick={() => dispatch(decrement)}>Decrement</button>
        </div>
    );
}

export default CounterReduce;
