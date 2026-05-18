import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoWarningOutline } from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './NotFound.css';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-layout animate-fade-in">
      <Card hoverable={true} className="not-found-card">
        <IoWarningOutline size={64} className="not-found-icon animate-float" />
        <h1 className="nf-title">404</h1>
        <h3 className="nf-subtitle">Page Not Found</h3>
        <p className="nf-desc">The study workspace you are looking for has either been moved, deleted, or never existed in the curriculum index.</p>
        <div className="nf-actions">
          <Button variant="primary" onClick={() => navigate('/dashboard')}>
            Back to Workspace Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
}
