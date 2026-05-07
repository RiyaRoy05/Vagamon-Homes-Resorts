import UserHeader from "../components/common/UserHeader";
// import UserFooter from "@/components/common/UserFooter";

export const metadata = {
  robots: "noindex, nofollow",
};

export default function UserLayout({ children }) {
  return (
    <>
      <UserHeader />
      {children}
      {/* <UserFooter /> */}
    </>
  );
}
