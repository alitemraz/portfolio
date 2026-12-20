import posts from "./data.js";

console.log(posts)

const today = document.getElementById("today");
const year = document.getElementById("year");
const postList = document.getElementById("post-list")
if (today) {
  today.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

if (year) {
  year.textContent = new Date().getFullYear();
}

if (postList && posts.length > 0) {
  const items = posts.map((post) => {
    const li = document.createElement("li");

    const time = document.createElement("time");
    time.textContent = post.date;

    const link = document.createElement("a");
    link.href = `post.html?name=blog/${post.name}`;
    link.textContent = post.title;

    li.append(time, link);
    return li;
  });

  postList.replaceChildren(...items);
}
