# Searchable Projects Page

## 1. Which of your files are Client Components, and why?

The `components/searchable-project.tsx` and `app/projects/[slug]/favorite-button.tsx` files are Client Components because they use interactive features like `useState` and click events. These components need "use client" to work properly in the browser.

## 2. Why is your /projects page not a Client Component?

The `/projects` page is not a Client Component because it only reads and displays project data. It can work as a Server Component and does not need client-side state.

## 3. How does the list get from the server page to the search box?

The server page imports the projects array from `lib/projects.ts` and passes it to the SearchableProjects component using props. The search component receives the data and filters the projects when the user types.
