import { Sticker } from '../components/Sticker'
import styled from 'styled-components'

const List = styled.ul`
display: flex;
justify-content: flex-start;
align-items: center;
flex-wrap: wrap;
width: 60%;
`

export const StickerList = ({ stickers, onSelect }) => {
    return (
        <List>
            {stickers.map((sticker, index) => {
                return (
                    <Sticker
                        key={index}
                        img={sticker.img}
                        label={sticker.label}
                        onSelect={onSelect}
                    ></Sticker>
                )
            })}
        </List>
    )
}