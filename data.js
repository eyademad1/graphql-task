let users = [
  { id: '1', name: 'Omar Khaled', email: 'omar.khaled@gmail.com' },
  { id: '2', name: 'Lina Hassan', email: 'lina.hassan@outlook.com' },
  { id: '3', name: 'Youssef Ali', email: 'youssef.ali@icloud.com' },
  { id: '4', name: 'Fatma Mohamed', email: 'fatma.mohamed@gmail.com' },
  { id: '5', name: 'Khaled Mansour', email: 'khaled.mansour@yahoo.com' },
];

let posts = [
  { id: '1', title: 'JavaScript Programming Basics', content: 'In this article, we will cover core JavaScript concepts like variables, functions, and patterns.', userId: '1' },
  { id: '2', title: 'How to Build a React Project From Scratch', content: 'A comprehensive guide to creating a new React app and using its core components.', userId: '2' },
  { id: '3', title: 'Tips to Improve Website Performance', content: 'Best practices to speed up website loading times and enhance user experience.', userId: '3' },
  { id: '4', title: 'Introduction to GraphQL and Its Advantages Over REST APIs', content: 'Learn how GraphQL works and why it is often the better choice in many use cases.', userId: '1' },
  { id: '5', title: 'Top JavaScript Libraries in 2024', content: 'A list of must-know libraries for every JavaScript developer.', userId: '4' },
];

let comments = [
  { id: '1', text: 'Great article, thanks for the clear explanation!', userId: '2', postId: '1' },
  { id: '2', text: 'I just started learning React, these tips are very helpful.', userId: '5', postId: '2' },
  { id: '3', text: 'These tips helped me improve my website speed a lot.', userId: '1', postId: '3' },
  { id: '4', text: 'This is exactly what I was looking for, thanks!', userId: '3', postId: '4' },
  { id: '5', text: 'I hope you explain each of these libraries in detail.', userId: '5', postId: '5' },
  { id: '6', text: 'Please explain advanced JavaScript concepts in a future article.', userId: '4', postId: '1' },
];

module.exports = { users, posts, comments };
