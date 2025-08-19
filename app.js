const heading = React.createElement("h1", {id: "heading"}, "hello mawa")

const parent = React.createElement("div", {id: "parent"},
     React.createElement("div", {id: "child"}, 
        React.createElement("h1", {id: "heading"}, "im okay with you")))


const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent)