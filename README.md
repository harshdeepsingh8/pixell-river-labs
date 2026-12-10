# Pixell River Financial Labs

Full Stack Development course labs.

## Lab 5.2 – Employee Directory Search

### 1. What change I made

I added a search box to the Employees page in the Pixell River Financial app. The search filters the employee directory using the names in the existing employee records. The page starts by showing the full list. As the user types, the list updates to show matching employees. Clearing the search box brings the full list back.

### 2. Tools I used

I installed Fuse.js as a dependency in the frontend and used it with the employee records that the page already loads. I used React's useState hook to store what the user types and useMemo to reuse the Fuse.js search index until the employee list changes. The existing employee table renders the results returned by the search.

### 3. How this changes the user experience

Users can find an employee by typing part of their name instead of scrolling through the whole directory. The results update as they type, so there is no search button to click. Fuse.js can also handle small spelling mistakes. If there are no matches, the page shows a message so the user knows to change or clear their search.

### 4. What I learned about the app

This change helped me understand the difference between data that comes from the backend and the part of that data the frontend displays. The employee list comes from the existing app, while the search text is temporary state on the page. The filtered results are calculated from those two things. This also showed me how I could add a feature using the existing employee data and table.