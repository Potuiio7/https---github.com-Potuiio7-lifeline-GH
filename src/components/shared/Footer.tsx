export default function Footer() {
  return (
    <footer className="bg-muted/40 py-6">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} LifeLine GH. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
