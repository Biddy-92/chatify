// How to make animated gradient border 👇
// https://cruip-tutorials.vercel.app/animated-gradient-border/
function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.cyan.500)_86%,_theme(colors.cyan.300)_90%,_theme(colors.cyan.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-2xl border border-transparent animate-border  flex overflow-hidden">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;

// just chatgpt if not understanding

// function BorderAnimatedContainer({ children })

// এটা component declare করছে, children props হিসেবে নিচ্ছে।

// {children} inside div

// এখানে যেটা লিখবেন <BorderAnimatedContainer> এর মধ্যে, সেটা render হবে।

// App.jsx তে ব্যবহার

// <h1> আর <button> children হিসেবে যাবে।

// Wrapper div-এর ভিতরে তারা render হবে।

// BorderAnimatedContainer হলো একটা wrapper component
// যেটার ভেতরে আমরা যেকোনো JSX রাখতে পারি। 
// যেটা আমরা ভেতরে রাখবো, সেটাকে React automatically props.children হিসেবে পাঠাবে