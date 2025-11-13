import React from 'react';
import styled from 'styled-components';
import { LucideIcon } from 'lucide-react';
import Image from 'next/image';

interface DocumentCardProps {
  name: string;
  issuer: string;
  documentId: string;
  icon?: LucideIcon;
  imagePath?: string;
  status: string;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ name, issuer, documentId, icon: Icon, imagePath, status }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="icon-wrapper">
          {imagePath ? (
            <Image 
              src={imagePath} 
              alt={name} 
              width={104} 
              height={104} 
              className="image-icon"
            />
          ) : Icon ? (
            <Icon className="icon" size={104} strokeWidth={1.5} />
          ) : null}
        </div>
        <div className="card-info">
          <p className="card-name">{name}</p>
          <span className={`status ${status}`}>{status}</span>
        </div>
        <div className="hover-info">
          <p className="document-id">ID: {documentId}</p>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    width: 195px;
    height: 285px;
    background: #020617;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 20px;
    color: white;
    transition: 0.2s ease-in-out;
    position: relative;
  }

  .icon-wrapper {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.2s ease-in-out;
    margin-top: 10px;
  }

  .icon {
    transition: 0.2s ease-in-out;
    color: #ffffff;
  }

  .image-icon {
    transition: 0.2s ease-in-out;
    object-fit: contain;
  }

  .card-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    z-index: 2;
    width: 100%;
  }

  .card-name {
    font-size: 16px;
    font-weight: bold;
    text-align: center;
    margin: 0;
  }

  .status {
    font-size: 11px;
    padding: 4px 12px;
    border-radius: 12px;
    font-weight: 600;
    text-transform: capitalize;
  }

  .status.verified {
    background: #22c55e;
    color: white;
  }

  .status.pending {
    background: #eab308;
    color: white;
  }

  .hover-info {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: 0.2s ease-in-out;
    z-index: 3;
    background: rgba(49, 49, 49, 0.95);
    border-radius: 20px;
  }

  .document-id {
    font-size: 14px;
    font-weight: bold;
    word-break: break-all;
    padding: 0 20px;
    text-align: center;
    margin: 0;
  }

  .card:hover > .hover-info {
    opacity: 1;
  }

  .card:hover > .icon-wrapper {
    filter: blur(3px);
    animation: anim 3s infinite;
  }

  @keyframes anim {
    0% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(-15px);
    }

    100% {
      transform: translateY(0);
    }
  }

  .card:hover {
    transform: scale(1.04) rotate(-1deg);
  }
`;

export default DocumentCard;
