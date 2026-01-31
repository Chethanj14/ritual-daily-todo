import PageLayout from "../components/PageLayout";
import EditableTodo from "../components/EditableTodo";

export default function WorkingAge() {
  return (
    <PageLayout title="🌇 𝓔𝓿𝓮𝓷𝓲𝓷𝓰 𝓡𝓲𝓽𝓾𝓪𝓵 🕒 ⟦ 𝟹:𝟶𝟶 ᴘᴍ → 𝟽:𝟶𝟶 ᴘᴍ ⟧">
      <EditableTodo category="working-age" />
    </PageLayout>
  );
}
