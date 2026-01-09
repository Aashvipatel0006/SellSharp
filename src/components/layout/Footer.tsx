const Footer = () => {
  return (
    <footer className="border-t py-6">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} SellSharp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
