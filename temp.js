const backendURL="https://email-subscribe-app.vercel.app/api/subscribe";

const email = "prem@prem.com"
    const backendData = await fetch(backendURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: email })
    }).then(res => res.json())
    .then(data => {
        if (data.success) {
            alert(`${data.message}  with EmailID ${email}`);
            console.log(`Thank you for subscribing with ${email}!`); // Log to console
        }
        else {
            alert('Subscription failed. Please try again.');
        }
    })
    .catch(eror=>{
        console.error('Error:', eror);
        alert('An error occurred while subscribing. Please try again later.');
    })