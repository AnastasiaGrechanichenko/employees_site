import {BrowserRouter,Link,Routes,Route} from "react-router-dom";
import List from "./List"
import Editor from "./Editor";
import "./App.css";



function App() {

  return (
    <BrowserRouter>
      <div>
        <nav className="menu">
          <Link to ="/">Список сотрудников</Link>
          <Link to="/editor">Редактор</Link>
        </nav>
        <Routes>
          <Route path="/" element={<List/>}/>
          <Route path="/editor" element={<Editor/>}/>
        </Routes>      
      </div>
    </BrowserRouter>
  );
}

export default App
