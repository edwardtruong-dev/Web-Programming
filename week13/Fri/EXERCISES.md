# Week 13 Friday — Practice Exercises 1~4

## Exercise 1
- `<Link to="/profile">` uses React Router's History API to update the URL and re-render only the matched component — no full page reload, no network request, React state is preserved.
- `<a href="/profile">` causes a full browser navigation: a new HTTP request is sent, the entire page is re-fetched and re-parsed, and all React state is lost.

## Exercise 2
Implemented in `src/exercises/Ex2_ReviewDetail.jsx` (route `/products/:productId/reviews/:reviewId`):

```jsx
const { productId, reviewId } = useParams();
```

## Exercise 3
Implemented in `src/pages/Contact.jsx` and `src/exercises/Ex3_Success.jsx`:

```jsx
const navigate = useNavigate();
navigate('/success', { replace: true });
```

## Exercise 4
`<Outlet/>` is a placeholder inside a parent layout component (e.g. `src/Layout.jsx`, between `<nav>` and `<footer>`) that tells React Router where to render the matched child route's element.