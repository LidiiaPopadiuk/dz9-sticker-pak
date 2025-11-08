import { Component } from "react"
import styled from "styled-components"

const StickerItem = styled.li`
  cursor: pointer;
  list-style: none;
  display: inline-block;
  margin: 10px;
  text-align: center;
  padding: 10px;
  border: 2px solid transparent;
  border-radius: 10px;
  transition: all 0.3s;
//    width: calc(33.33% - 10px);
   &:hover {
    transform: scale(1.1);
    border-color: deeppink;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  }
`
const StickerLabel = styled.p`
  font-weight: bold;
`;

export const Sticker = ({ img, label, onSelect }) => {
    return (
        <StickerItem onClick={() => onSelect({ img, label })}>
            <img src={img} alt={label} />
            <StickerLabel>{label}</StickerLabel>
        </StickerItem>
    )
}