import PageLayout from "../components/PageLayout";
import EditableTodo from "../components/EditableTodo";

export default function Religious() {
  return (
    <PageLayout title="🌅 𝓜𝓸𝓻𝓷𝓲𝓷𝓰 𝓡𝓲𝓽𝓾𝓪𝓵 🕒 ⟦ 𝟹:𝟺𝟶 ᴀᴍ → 𝟷𝟷:𝟶𝟶 ᴀᴍ ⟧">
      <EditableTodo category="religious" />
    </PageLayout>
  );
}
