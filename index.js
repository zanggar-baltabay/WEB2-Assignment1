const express = require('express');
const app = express();
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));
function makePage(result =''){
  return`<!DOCTYPE html>
  <html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="https://img.freepik.com/premium-vector/budget-icon-blue-color-deign_965649-14714.jpg">
  
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <div class="container">
    <h1>BMI Calculator</h1>
      <form action="/calculate-bmi" method="POST">
      <div><input  type="number" step="any" name="height" placeholder="Height in meters(e.g., 1.75)" required></div>
      <div><input type="number" step="any" name="weight" placeholder="Weight in kilograms(e.g., 70)" required></div>
      <button type="submit" >Submit</button>
    </form>
    ${result}
  </div>
</body>
</html>`
}

app.get('/',(req,res)=>{
  res.send(makePage());
});

app.post('/calculate-bmi',(req,res)=>{
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);
  console.log(req.body);

  if(!Number.isFinite(weight)||!Number.isFinite(height)){
    return res.send(makePage(`<p class="red">Error: Write the numbers!</p>`));
  }
  if (weight <=0 || height<=0){
    return res.send(makePage(`<p class="red">Error: Write the correct numbers!</p>`));
  }
  const bmi = weight/(height**2);
  let result = '';
  let category = '';
  if (bmi<18.5){
    category = 'underweight';
    result = 'yellow'
  }
  else if(bmi<25){
    category = 'normal weight';
    result = 'green'
  }
  else if(bmi<30){
    category = 'overweight';
    result = 'orange'
  }
  else {
    category = 'obese';
    result = 'red'
  }
  res.send(makePage(`<p class="${result}">Your BMI is ${bmi.toFixed(2)} and you are ${category}.</p>`));
})

app.listen(3000,()=>{console.log('http://localhost:3000')});