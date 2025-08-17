import { Component } from "react";
import { Sticker } from "../Sticker/Sticker";
import { List } from "./StickerListStyled";

export class StickerList extends Component {
  render() {
    return (
      <List onClick={this.props.onChoose}>
        {this.props.stickers.map(({ img, label }, index) => (
          <Sticker img={img} label={label} key={index} />
        ))}
      </List>
    );
  }
}
