// const users = [
//     { id: 1, name: "Ali", age: 17, role: "admin" },
//     { id: 2, name: "Vali", age: 25, role: "user" },
//     { id: 3, name: "Soli", age: 15, role: "admin" },
//     { id: 4, name: "Gani", age: 30, role: "user" }
//   ];
  
//   //================1
  
//   const kattaYosh = users.filter(user => user.age > 18);
  
//   console.log(kattaYosh);
  
//   //================2
  
//   const ismlar = users.map(user => user.name);
  
//   console.log(ismlar);
  
//   //================3
  
//   const adminlar = users.filter(user => user.role === "admin");
  
//   console.log(adminlar);
  
  
  
//   const products = [
//     { name: "Laptop", price: 1200, category: "Electronics" },
//     { name: "T-shirt", price: 20, category: "Clothes" },
//     { name: "Smartphone", price: 800, category: "Electronics" },
//     { name: "Shoes", price: 50, category: "Clothes" }
//   ];
  
//   //================4
  
//   const chegirma = products.map(product => {
//     return {
//       ...product,
//       price: product.price * 0.9
//     };
//   });
  
//   console.log(chegirma);
  
//   //================5
  
//   const electronics = products.filter(
//     product => product.category === "Electronics"
//   );
  
//   console.log(electronics);
  
  
  
//   const names = ["ahmad", "bekzod", "dilshod", "elyor"];
  
//   //================6
  
//   const kattaHarf = names.map(name => {
//     return name[0].toUpperCase() + name.slice(1);
//   });
  
//   console.log(kattaHarf);
  
//   //================7
  
//   const uzunIsm = names.filter(name => name.length > 5);
  
//   console.log(uzunIsm);