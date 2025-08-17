import { Component } from "react";
import { Img, Item } from "./StickerStyled";

export class Sticker extends Component {
  render() {
    return (
      <Item id={this.props.index}>
        <Img data-tag="img" src={this.props.img} alt={this.props.label} />
      </Item>
    );
  }
}
