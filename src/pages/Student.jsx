import PageLayout from "../components/PageLayout";
import EditableTodo from "../components/EditableTodo";

export default function Student() {
  return (
    <PageLayout title="🍽️ 𝒜𝒻𝓉𝑒𝓇𝓃𝑜𝑜𝓃 𝓡𝓲𝓽𝓾𝓪𝓵 🕒 ⟦ 𝟷𝟷:𝟶𝟶 ᴀᴍ → 𝟹:𝟶𝟶 ᴘᴍ ⟧">
      <EditableTodo category="student" />
    </PageLayout>
  );
}
