# Learn Web Development Basics – HTML, CSS, and JavaScript Explained for Beginners

If you are learning web development, you will come across terms like HTML, CSS, and JavaScript. These are often called the building blocks of the Web.

These three tools dominate web development. Every library or tool seems to be centered around HTML, CSS, and JS. So if you want to become a web developer, you need to learn them well.

You'll also discover that websites are mostly built from these three languages.

But you're probably wondering what each one is and what it's really used for. What makes these languages so special and important? And what makes them so ubiquitous that you can’t help but see them in every tutorial and topic based on web development?

Well, now you need wonder no more.

In this article, I will explain the basics of what HTML, CSS, and JavaScript are, how they make the Web work, and what they do on their own.

## What is the Internet?

The internet is simply a network of computers that communicate with each other to send and receive data (information).

Each of these computers on the internet can be distinguished and located by a unique number called an **IP Address.** An IP Address looks something like this: `168.212.226.204`

### What is the Web?

The Web is a subset of the internet.

Like every other computer network out there, the Web is made up of two main components: the web browser client and the web server.

The client requests the data and the server **shares** or **serves** its data. To achieve this, the two parties have to establish an agreement. That agreement is called the **Application Programming Interface** or in short, the **API.**

But this data has to be arranged and formatted into a form that's understandable by end-users who have a wide range of technical experiences and abilities.

This is where HTML, CSS, JavaScript and the whole concept of web development come into play.

## What is HTML?

HTML stands for **Hyper Text Markup Language.**

[Dictionary.com]() defines a Markup as:

> _a set of detailed instructions, usually written on a manuscript to be typeset, concerning style of type, makeup of pages, and the like._

So you can think of HTML as the language used for creating detailed instructions concerning style, type, format, structure and the makeup of a web page before it gets printed (shown to you).

But in the context of web development, we can replace the term ‘printed’ with ‘rendered’ as a more accurate term.

HTML helps you structure your page into elements such as paragraphs, sections, headings, navigation bars, and so on.

To illustrate what a page looks like, let's create a basic HTML document:

    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="ie=edge">
      <link rel="stylesheet" href="./styles.css">
      <title>Document</title>
    </head>
    <body>
      <h1>This is a first level heading in HTML. With CSS, I will turn this into red color</h1>
      <h2>This is a second level heading in HTML. With CSS, I will turn this into blue color</h2>
      <h3>This is a third level heading in HTML. With CSS, I will turn this into green color</h3>
      <p>This is a <em>paragragh</em> As you can see, I placed an empahisis on the word "paragraph". Now, I will change also
        the background color of the word "paragraph" to black, and its text color  to green, all with just CSS.</p>
      <p>The main essence of this tutorial is to:</p>
        <ul>
           <li>Show you how to format a web document with HTML</li>
           <li>Show you how to design a web page with CSS</li>
           <li>Show you how to program a web document with JavaScript</li>
        </ul>
    
      <p>Next, I am going to add the following two numbers and display the result, all with JavaScript<p/>
        <p>First number:<span id= "firstNum">2</span> <br></p>
        <p>Second number: <span id= "secondNum">7</span> </p>
        <p>Therefore, the sum of the two of those numbers is: <span id= "answer">(placeholder for the answer)</span></p>
        <input type="button" id="sumButton" value="Click to add!">
    </body>
    </html>
    

This is how you can format and structure a document with just HTML. As you can see, this markup contains some web elements such as:

*   Level 1 heading `h1`
    
*   Level 2 heading `h2`
    
*   Level 3 heading `h3`
    
*   A paragraph `p`
    
*   An unordered list with bullet points `ul` `li`
    
*   A button input `input`
    
*   And the whole body of the page `body`
    

This is what that markup above renders on a web browser:

_localhost:3000/index.html_

You can also add attributes to these elements which you can use to identify the elements and access them from other places in the site.

In our example, we set the `id` attributes to all of the three `span` elements. This will help us access them from our JavaScript as you will see later.

Think of this attribute the same way as your social media username. With this name, others can find you on social media. And someone can also refer to you or mention you with this name (you can get tagged in a post, and so on).

This page is very basic and unattractive, though. If you are building anything other than a demo, you will need to add some basic styling to make it more presentable. And we can do exactly that with CSS.

Want to learn more about HTML? You can [start with freeCodeCamp's Responsive Web Design certification]() and this [brand new full HTML course from Beau Carnes]().

## What is CSS?

While HTML is a **markup language** used to format/structure a web page, CSS is a **design language** that you use to make your web page look nice and presentable.

CSS stands for **Cascading Style Sheets**, and you use it to improve the appearance of a web page. By adding thoughtful CSS styles, you make your page more attractive and pleasant for the end user to view and use.

Imagine if human beings were just made to have skeletons and bare bones – how would that look? Not nice if you ask me. So CSS is like our skin, hair, and general physical appearance.

You can also use CSS to layout elements by positioning them in specified areas of your page.

To access these elements, you have to “select” them. You can select a single or multiple web elements and specify how you want them to look or be positioned.

The rules that govern this process are called [CSS **selectors**]()**.**

With CSS you can set the colour and background of your elements, as well as the typeface, margins, spacing, padding and so much more.

If you remember our example HTML page, we had elements which were pretty self-explanatory. For example, I stated that I would change the color of the level one heading `h1` to red.

To illustrate how CSS works, I will be sharing the code which sets the background-color of the three levels of headers to red, blue, and green respectively:

    h1 {
      background-color: #ff0000;
    }
    
    h2 {
      background-color: #0000FF;
    }
    
    h3 {
      background-color: #00FF00;
    }
    
    em {
      background-color: #000000;
      color: #ffffff;
    }
    

The above style, when applied, will change the appearance of our web page to this:

Cool, right?

We access each of the elements we want to work on by "selecting" them. The `h1` selects all level 1 headings in the page, the `h2` selects the level 2 elements, and so on. You can select any single HTML element you want and specify how you want it to look or be positioned.

Want to learn more about CSS? You can check out the [second part of freeCodeCamp's Responsive Web Design]() certification to get started.

## What is JavaScript?

Now, if HTML is the **markup language** and CSS is the **design language**, then JavaScript is the **programming language.**

If you don’t know what programming is, think of certain actions you take in your daily life that involve logic and decision-making. For example, you want to buy a new car. You are presented with a list of cars and their prices. You want to buy the cheapest car, so you filter the list by price and then select the first car. This is a simple example of programming logic.

JavaScript allows you to add interactivity to your web pages. It can respond to user actions, manipulate the content of the page, and communicate with web servers.

To illustrate how JavaScript works, let's go back to our example HTML page. We had two numbers and a button to add them. We can use JavaScript to perform this addition and display the result.

```javascript
const firstNum = document.getElementById("firstNum").textContent;
const secondNum = document.getElementById("secondNum").textContent;
const sumButton = document.getElementById("sumButton");
const answerSpan = document.getElementById("answer");

sumButton.addEventListener("click", () => {
  const sum = parseInt(firstNum) + parseInt(secondNum);
  answerSpan.textContent = sum;
});
```

This JavaScript code will:

1.  Get the values of the first and second numbers from the HTML page.
2.  Get a reference to the 
