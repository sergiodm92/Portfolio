"use client"
import React from 'react';
import styled, { keyframes } from 'styled-components';
import Image from "next/image";

// Importa el SVG del logo de JavaScript
import JavaScriptLogo from '../../../../../assets/images/node-js.svg'

const rotateAnimation = keyframes`
  100% {
    transform: rotate(360deg);
  }
`;

const floatAnimation = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-30px);
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  scale: 0.7;
  justify-content: center;
  align-items: center;
  animation: ${floatAnimation} 5s ease-in-out infinite;
  @media screen and (max-width: 1600px) {
    scale: 0.5;
  }
  @media screen and (max-width: 1279px) {
    scale: 0.5;
  }
  @media screen and (max-width: 1023px) {
    scale: 0.5;
  }
  @media screen and (max-width: 990px) {
    scale: 0.5;
  }
  @media screen and (max-width: 875px) {
    display: none
  }
`;



const JavaScriptIcon = () => {
  return (
    <Wrapper>
      <Image src={JavaScriptLogo} alt="JavaScript Logo"  height={150}/>
    </Wrapper>
  );
};

export default JavaScriptIcon;
