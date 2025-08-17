import { Component } from "react";
import stickers from "./data/sticker.json";
import { StickerList } from "./components/StickerList/StickerList";
import { Choice } from "./components/Choice/Choice";
import { GlobalStyles } from "./components/GlobalStyles/GlobalStyles";
import { Main } from "./AppStyled";

class App extends Component {
  state = {
    stickers: stickers,
    choice: "",
    img: "#",
  };

  choosesSticker = (e) => {
    if (e.target.dataset.tag === "img") {
      this.setState({ choice: e.target.alt, img: e.target.src });
    }
  };

  render() {
    return (
      <Main>
        <GlobalStyles />
        <StickerList
          onChoose={this.choosesSticker}
          stickers={this.state.stickers}
        />
        <Choice img={this.state.img} choice={this.state.choice} />
      </Main>
    );
  }
}

export default App;
