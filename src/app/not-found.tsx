import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container py-24">
      <p className="eyebrow">404</p>
      <h1 className="page-title">This page is gone.</h1>
      <p className="lead mt-4">The route does not exist, or the project moved.</p>
      <Link href="/" className="btn mt-8">
        Back home
      </Link>
    </div>
  );
}
