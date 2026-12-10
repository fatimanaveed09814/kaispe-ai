import SectionTwo from "./SectionTwo";
import { getBlogPosts } from "@/lib/wordpress-blogs";

export default async function BlogsSectionTwoLoader() {
    const blogs = await getBlogPosts();
    return <SectionTwo blogs={blogs} />;
}