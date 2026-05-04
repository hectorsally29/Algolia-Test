*Question 1*  

 
From: marissa@startup.com  
Subject:  Bad design  

Hello,  
  
Sorry to give you the kind of feedback that I know you do not want to hear, but I really hate the new dashboard design. Clearing and deleting indexes are now several clicks away. I am needing to use these features while iterating, so this is inconvenient.  
   
Thanks,  
Marissa  

Answer:

Hello Marissa,

No worries at all! Thank you so much for your candid feedback. We truly value hearing how we can improve your experience with Algolia.

I’ve shared your note regarding the index management workflow directly with our design team. Feedback like yours is essential for helping us make the dashboard more intuitive for developers.

While UI changes take some time to implement, I want to make sure your current iteration process is as fast as possible. To bypass the dashboard clicks entirely, I recommend using our API Helper Methods.

Steps:

Setup: Use a quick script (Node.js or Python) with your App ID, Admin API Key, and the Index Name.

Actions: Use the clearObjects or Delete methods from the API client. Here is the documenation for both methods. 

Delete: https://www.algolia.com/doc/libraries/sdk/methods/search/delete-index 

Clear Objects: https://www.algolia.com/doc/libraries/sdk/v1/methods/clear-objects

Workflow: You can run this script directly from your terminal whenever you need to reset your environment, avoiding the dashboard entirely.

Let me know if you’d like a code snippet to get that script started.

Best,

Hector Salgado
Customer Success Engineer
Algolia






  
--

*Question 2*:   
  
From: carrie@coffee.com  
Subject: URGENT ISSUE WITH PRODUCTION!!!!  
  
Since today 9:15am we have been seeing a lot of errors on our website. Multiple users have reported that they were unable to publish their feedbacks and that an alert box with "Record is too big, please contact enterprise@algolia.com".  
  
Our website is an imdb like website where users can post reviews of coffee shops online. Along with that we enrich every record with a lot of metadata that is not for search. I am already a paying customer of your service, what else do you need to make your search work?  
  
Please advise on how to fix this. Thanks.   

Answer:

Hello Carrie,

Thank you for reaching out. I completely understand the frustration here, especially since this is currently halting your production.

The “Record is too big” error indicates that an individual record in your batch exceeds Algolia’s size limits. For Standard, Premium, and Grow plans, the limit is 100 KB per record (with a recommended average of 10 KB for optimal performance).

How to fix: 

Reduce metadata per record, keeping only what’s needed for search, ranking, or display.

Split large records into smaller ones if possible.

Here is the documentation to show you what you need to do to reduce your record size. As well as the limits that I mentioned above. https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/reducing-object-size?utm_medium=page_link&utm_source=dashboard 

If a higher limit is something you may be interested in. Please email our account team to get you sorted. 

Please dont hesitate to ask anymore questions you may have for us.

Hector Salgado
Customer Success Engineer
Algolia
  
--

*Question 3*:   


From: marc@hotmail.com  
Subject: Error on website  
  
Hi, my website is not working and here's the error:  
  
![error message](./error.png)  
  
Can you fix it please?  

Answer: 

Hello Marc,

The "searchkit is not defined" error you’re seeing is essentially a front-end loading issue. It means the code is trying to reference Searchkit, but the library hasn't loaded, usually because it isn’t installed, didn’t bundle correctly, or is firing too late in the execution order.

To clarify, this isn't an issue with Algolia being down or your API keys failing, it’s strictly a local configuration problem.

Next Steps:

I’d recommend trying this first before we dig any deeper:

If you are using Searchkit: Ensure it is properly installed and wired up per their documentation, then run a clean rebuild and refresh.

If you aren't using it: Strip out any remaining Searchkit references in your code so the browser stops looking for the library.

If the issue persists after a rebuild, let me know. We can look into alternatives or even hop on a call with your technical team to troubleshoot the implementation further.

Best,

Hector Salgado
Customer Success Engineer
Algolia



