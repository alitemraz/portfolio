import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";

 const fileName = new URLSearchParams(location.search).get("name")

 console.log(fileName)

 const response = await fetch(fileName)

if (!response.ok)
{
  throw new Error("please provide a valid file");
}

const content = await response.text();


document.body.innerHTML = marked.parse(content)

let goBack = document.createElement("a")

goBack.href = "/"
goBack.innerHTML = "&nLeftarrow; Return"
document.body.append(document.createElement("hr"))
document.body.append(goBack)
