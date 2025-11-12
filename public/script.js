// script.js
//WAY 1


/*

How It Works

You manually create an XMLHttpRequest object.

You call .open() with POST and the URL.

You attach a callback (xhr.onload) to check if the server responded with success.

You call .send(formData) to actually send data.

FormData automatically serializes your form into multipart/form-data.


Pros ✅

Works in very old browsers(IE7 +).

Full control over request(can track upload progress, cancel request).

Good if you need very low - level control.

    Cons ❌

Verbose(lots of boilerplate).

Uses callbacks(xhr.onload), not promises(harder to chain or handle errors cleanly).

Harder to read & maintain compared to modern code.*/
// Add event listener to the contact form submit button
const contactForm = document.querySelector('.contact form');

// const contactForm = document.getElementById('contactMe');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault(); // Stop the browser's default form submit

    // Step 1: Manually get values from the form fields
    const name = contactForm.querySelector('input[name="name"]').value;
    const email = contactForm.querySelector('input[name="email"]').value;
    const message = contactForm.querySelector('textarea[name="message"]').value;

    // Step 2: Basic validation
    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        alert('Please fill in all fields wwww');
        return;
    }

    // Step 3: Prepare form data
    const formData = new FormData(contactForm);

    // Step 4: Send AJAX request
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'contact'); // URL to send data to
    xhr.onload = function () {
        if (xhr.status === 200) {
            alert('Form submitted successfully');
            contactForm.reset();
        } else {
            alert('Error submitting form');
        }
    };
    xhr.send(formData);
});

/**
 * How It Works

Uses fetch(), which is promise-based (modern way to do HTTP requests).

No need to manually create an XMLHttpRequest.

Cleaner syntax with async/await (looks like synchronous code).

Same FormData object is used to send data.

Pros ✅

Modern, clean, and easier to read.

Returns a Promise, so you can use await or .then().

Built-in support for streaming, JSON parsing, and better error handling.

Fully supported in all modern browsers.

Cons ❌

Doesn’t work in very old browsers (IE11 and below) without polyfill.

No direct progress events (you need extra code if you want upload progress).

*/


//WAY 2 - working both
// const contactForm = document.querySelector('.contact form');
// // OR

// // const contactForm = document.getElementById('contactMe');
// contactForm.addEventListener('submit', async function(event) {
//     event.preventDefault();

//     // Get form data
// // Step 1: Get form data directly
//     const formData = new FormData(contactForm);

//     // Validate
// // Step 2: Validation using FormData.get()
//     if (!formData.get('name') || !formData.get('email') || !formData.get('message')) {
//         alert('Please fill in all fields');
//         return;
//     }

//     // Send to Node.js server
// // Step 3: Send using Fetch API
//     try {
//         const response = await fetch('/contact', {
//             method: 'POST',
//             body: formData
//         });

//         if (response.ok) {
//             alert('Form submitted successfully!');
//             contactForm.reset();
//         } else {
//             alert('Error submitting form.');
//         }
//     } catch (error) {
//         console.error('Error:', error);
//         alert('Failed to submit form. Please try again later.');
//     }
// });


/**
 * Which One Is Better?

✅ Way 2 (fetch) is better for most modern projects.

Reasons:

Simpler & cleaner code with async/await.

Easier error handling.

Native Promise support (fits into modern JavaScript codebases).

Works perfectly for your use case (simple form submission).

Use Way 1 (XHR) only if:

You must support very old browsers (IE10 or older).

You need upload progress tracking (xhr.upload.onprogress).

You’re working in an environment where fetch is unavailable and you cannot use a polyfill.
 */