import styled, { css } from 'styled-components';

export default styled.div(() => {
  return css`
    margin: 8px 0;
    .loader {
      border: 10px solid #f3f3f3;
      border-top: 10px solid #3e67bb;
      border-radius: 50%;
      width: 80px;
      height: 80px;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    .banner {
      background-color: rgb(212, 247, 213);
      border-radius: calc(0.125rem);
      color: rgb(21, 111, 53);
      box-shadow: rgba(21, 111, 53, 0.1) 0px 0px 0px 0.0625rem inset;
      display: inline-block;
      font-size: max(0.75rem, 12px);
      font-weight: bold;
      line-height: calc(1.25rem);
      padding: 0px 0.5rem;
      text-transform: uppercase;
    }

    purplebanner {
      textalign: center;
      backgroundcolor: rgb(241, 233, 251);
      borderradius: calc(0.125rem);
      color: rgb(104, 31, 195);
      boxshadow: rgba(104, 31, 195, 0.1) 0px 0px 0px 0.0625rem inset;
      padding: 2px 4px;
    }
  `;
});
