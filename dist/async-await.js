"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchPosts = void 0;
const fetchPosts = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await response.json();
    console.log("Fetched Posts:", posts);
};
exports.fetchPosts = fetchPosts;
(0, exports.fetchPosts)();
