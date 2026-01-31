import PageLayout from "../components/PageLayout";
import EditableTodo from "../components/EditableTodo";

export default function OldAge() {
  return (
    <PageLayout title="🌙 𝓝𝓲𝓰𝓱𝓽 𝓡𝓲𝓽𝓾𝓪𝓵 🕒 ⟦ 𝟽:𝟶𝟶 ᴘᴍ → 𝟷𝟶:𝟶𝟶 ᴘᴍ ⟧ ">
      <EditableTodo category="old-age" />
    </PageLayout>
  );
}
