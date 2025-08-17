import { Component } from "react";
import { Wrap, Text, Img } from "./ChoiceStyled";
import { LuMousePointerClick } from "react-icons/lu";

export class Choice extends Component {
  render() {
    return (
      <Wrap>
        {this.props.choice ? (
          <Img src={this.props.img} alt={this.props.choice} />
        ) : (
          <LuMousePointerClick fill="#6c1314" stroke="#6c1314" size="120px" />
        )}

        <Text id="sticker-output">
          {this.props.choice
            ? this.props.choice
            : "Click on stickers to interact"}
        </Text>
      </Wrap>
    );
  }
}
