import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function PageNotFound() {
  return (
    <>
      <Header />
      <div className="flex flex-col justify-center items-center min-h-[calc(100vh-160px)] bg-white px-4 text-center">
        <img
          src="https://www.dochipo.com/wp-content/uploads/2024/01/404-Error-Animation-4.gif"
          alt="404 Not Found"
          className="w-auto max-h-[40vh] object-contain"
        />
        <Link
          to="/"
          className="mt-6 px-6 py-2 bg-sky-700 text-white font-medium rounded-lg hover:bg-blue-700 transition"
        >
          Go Home
        </Link>
      </div>
      <Footer />
    </>
  );
}

export default PageNotFound;




