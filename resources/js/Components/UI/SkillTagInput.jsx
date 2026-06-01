import Input from './Input';
import Badge from './Badge';
import { useMemo, useState } from 'react';

export default function SkillTagInput({
    skills = [],
    value,
    onChange,
    placeholder = 'Add skills like customer service, bookkeeping, React...',
}) {
    const arrayMode =  Array.isArray(skills);
    const [draft, setDraft] = useState('');

    const normalizedSkills = useMemo(() => {
        if (Array.isArray(skills)) {
            return skills;
        }

        if (typeof skills === 'string') {
            return skills
                .split(',')
                .map((skill) => skill.trim())
                .filter(Boolean);
        }

        return [];
    }, [skills]);

    const addSkill = (rawValue) => {
        const nextSkill = rawValue.trim();

        if (!nextSkill || !arrayMode) {
            return;
        }

        if (normalizedSkills.includes(nextSkill)) {
            setDraft('');
            return;
        }

        onChange?.([...normalizedSkills, nextSkill]);
        setDraft('');
    };

    const removeSkill = (skillToRemove) => {
        if (!arrayMode) {
            return;
        }

        onChange?.(normalizedSkills.filter((skill) => skill !== skillToRemove));
    };

    return (
        <div className="space-y-3">
            {arrayMode && normalizedSkills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {normalizedSkills.map((skill) => (
                        <button
                            key={skill}
                            type="button"
                            onClick={() => removeSkill(skill)}
                            className="text-left"
                        >
                            <Badge tone="blue">
                                {skill}
                            </Badge>
                        </button>
                    ))}
                </div>
            )}

            <Input
                value={arrayMode ? draft : value ?? ''}
                onChange={(event) => {
                    if (arrayMode) {
                        setDraft(event.target.value);
                    } else {
                        onChange?.(event);
                    }
                }}
                onKeyDown={(event) => {
                    if (!arrayMode) {
                        return;
                    }

                    if (event.key === 'Enter' || event.key === ',') {
                        event.preventDefault();
                        addSkill(draft);
                    }

                    if (event.key === 'Backspace' && !draft && normalizedSkills.length > 0) {
                        event.preventDefault();
                        removeSkill(normalizedSkills[normalizedSkills.length - 1]);
                    }
                }}
                onBlur={() => {
                    if (arrayMode) {
                        addSkill(draft);
                    }
                }}
                placeholder={placeholder}
            />
        </div>
    );
}