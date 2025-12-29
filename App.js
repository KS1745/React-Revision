{/* <div id="parent">
    <div id="child"> 
        <h1>I'm h1 tag</h1>
        <h2>I'm h2 tag
    </div>
</div> */}

const parent = React.createElement("div", {id: "parent"},React.createElement("div", {id: "child"}, [React.   createElement("h1",{}, "I'm h1 tag"), React.createElement("h2",{}, "I'm h2 tag") ]));

// const root1 = ReactDOM.createRoot(document.getElementById("parent"));

// console.log(root1);

// root1.render(parent);



// const heading = React.createElement("h1", {id: "heading", xyz: "abc"}, "Hello World from React!");

// console.log(heading) // React.createElement() is creating object

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
