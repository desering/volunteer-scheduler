import { Button } from "./ui/button";

const onShareButtonClicked = async () => {
  const url = window.location.href;
  const shareDetails = { url };
  if (navigator.share) {
    try {
      await navigator.share(shareDetails).then(() => {});
    } catch (error) {
      console.log("Sharing failed due to: ", error);
    }
  } else {
    alert(
      "Sharing is currently not supported on this browser, please switch to another one.",
    );
  }
};

type Props = {
  title: string;
};
export const ShareEventButton = (props: Props) => {
  return (
    <Button
      size="sm"
      colorPalette="olive"
      variant="ghost"
      onClick={() => onShareButtonClicked()}
    >
      {props.title}
    </Button>
  );
};
