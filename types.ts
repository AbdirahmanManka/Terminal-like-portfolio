import React from 'react';

export enum CommandType {
  HELP = 'help',
  ABOUT = 'about',
  PROJECTS = 'projects',
  SKILLS = 'skills',
  EXPERIENCE = 'experience',
  CONTACT = 'contact',
  EDUCATION = 'education',
  CLEAR = 'clear',
  SUDO = 'sudo',
  ASK = 'ask', // AI Command
  UNKNOWN = 'unknown'
}

export interface TerminalLine {
  id: string;
  type: 'input' | 'output';
  content: React.ReactNode;
  promptLabel?: string;
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  link?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}