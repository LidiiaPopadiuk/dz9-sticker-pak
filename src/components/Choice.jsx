import { Component } from "react";
import { StickerList } from "./StickerList";
import stickers from '../stickers.json'
import styled from "styled-components";

const Title = styled.h1`
margin-bottom: 40px;
`

const WrapperDiv = styled.div`
    display: flex;
    gap: 100px;
    background: radial-gradient(pink, transparent);
`

const SelectedDiv = styled.div`
   background: pink;
//    display: inline-block;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
   margin: 10px;
   text-align: center;
   width: 279px;
//    height: 336px;
   border-radius: 10px;
   padding: 10px;
   border: 2px solid deeppink;
`

const StickerSubtitle = styled.h2`
  font-weight: bold;
`;


export class Choice extends Component {

    state = {
        chosen: null
    }

    handleSelect = (li) => {
        this.setState({ chosen: li })
    }

    render() {
        return (
            <div>
                <Title>Sticker Piker</Title>
                <WrapperDiv>
                    <StickerList stickers={stickers} onSelect={this.handleSelect} />
                    <SelectedDiv>
                        {this.state.chosen ? (
                            <div>
                                <h2 style={{marginBottom: '40px'}}>You have chosen:</h2>
                                <img src={this.state.chosen.img} alt={this.state.chosen.label} />
                                <StickerSubtitle>{this.state.chosen.label}</StickerSubtitle>
                            </div>
                        ) : (
                            <h2>Click a sticker!</h2>
                        )}
                    </SelectedDiv>
                </WrapperDiv>
            </div>
        )
    }

}